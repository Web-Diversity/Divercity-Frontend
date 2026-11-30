// 로그인·회원가입 연결 지점. Supabase 클라이언트는 auth.js의 공용 인스턴스를 재사용합니다.
import {getSupabaseClient, supabaseConfigured} from './auth.js';

export const isConfigured = supabaseConfigured;

function friendlyMessage(error, signup) {
  const message = String(error?.message || '');
  if (/email not confirmed/i.test(message)) return '이메일 인증이 아직 완료되지 않았어요. 받은 메일의 인증 링크를 먼저 눌러주세요.';
  if (/invalid login credentials/i.test(message)) return '이메일 또는 비밀번호가 올바르지 않아요.';
  if (/already registered/i.test(message)) return '이미 가입된 이메일이에요. 로그인해 주세요.';
  if (/password.*(weak|short)|at least/i.test(message)) return '비밀번호가 너무 약해요. 8자 이상, 영문과 숫자를 함께 써주세요.';
  if (/rate limit|too many/i.test(message)) return '요청이 너무 많아요. 잠시 후 다시 시도해주세요.';
  return signup ? '회원가입을 완료하지 못했어요. 잠시 후 다시 시도해주세요.' : '로그인하지 못했어요. 잠시 후 다시 시도해주세요.';
}

async function client() {
  const supabase = await getSupabaseClient();
  if (!supabase) throw new Error('아직 로그인 서버(Supabase)가 연결되지 않았어요. 화면만 미리 볼 수 있습니다.');
  return supabase;
}

// credentials: {email, password, nickname}
// 반환: {needsConfirmation} — 이메일 인증이 켜져 있으면 세션 없이 가입만 됩니다.
export async function signUp({email, password, nickname}) {
  const supabase = await client();
  // nickname은 user_metadata로 저장되고, DB trigger가 이를 profiles.nickname으로 복사합니다.
  const {data, error} = await supabase.auth.signUp({
    email, password,
    options: {data: {nickname}, emailRedirectTo: location.origin},
  });
  if (error) throw new Error(friendlyMessage(error, true));
  return {needsConfirmation: !data.session};
}

// credentials: {email, password}
export async function signIn({email, password}) {
  const supabase = await client();
  const {error} = await supabase.auth.signInWithPassword({email, password});
  if (error) throw new Error(friendlyMessage(error, false));
}

export async function currentSession() {
  if (!isConfigured) return null;
  const supabase = await getSupabaseClient();
  const {data} = await supabase.auth.getSession();
  return data.session;
}
