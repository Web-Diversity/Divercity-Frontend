export function seedPosts() {
 const now=Date.now();
 const rows=[
 ['free','질문','[EN/KR] Looking for a quiet cafe near campus for finals! / 기말고사 공부할 카페 추천해주세요',"Hi everyone! I'm an exchange student here. The central library is always full these days. Does anyone know a cozy cafe near the main gate with good Wi-Fi and outlets? 안녕하세요, 교환학생입니다! 학교 정문 근처에 와이파이 잘 되고 콘센트 많은 카페 추천 부탁드려요!",'Alex_CA',24],
 ['free','정보','[팁] 외국인 친구와 함께 가기 좋은 학교 주변 맛집 리스트','영어 메뉴판이나 키오스크가 잘 되어 있고, 채식(Vegetarian) 옵션도 고를 수 있는 정문·후문 근처 식당들을 정리해 봤어요. 다들 추천하는 곳 있으면 댓글로 공유해요!','캠퍼스메이트',18],
 ['free','일상','First autumn at Soongsil Campus 🍂 / 한국 캠퍼스의 첫 가을',"Walking around campus after class today and the weather is amazing! Anyone else grabbing coffee between lectures? 수업 끝나고 캠퍼스 걷는데 날씨가 너무 좋네요!",'Emma_UK',32],
 ['free','질문','웹프로그래밍 팀플, 외국인 팀원이랑 소통 꿀팁 있나요?','이번에 글로벌 팀으로 프로젝트를 같이 하게 됐는데, 영어로 코드 리뷰하거나 일정 맞출 때 쓰기 좋은 툴이나 팁이 있다면 알려주세요!','코딩새싹',15],
 ['free','정보','Campus tips for new exchange students! / 신입 교환학생 캠퍼스 꿀팁',"1. Check library seat booking on the app. 2. Student Union 1F lounge is great for group study. 3. Join a language exchange meetup on Divercity! 궁금한 점 있으면 편하게 물어보세요.",'민수_KR',12],
 ['free','일상','Survived my 9 AM class today! 오늘도 1교시 출석 성공',"Three alarms later and I actually made it on time. Good luck to everyone with morning lectures! 아침 수업 있는 분들 모두 파이팅입니다!",'Yuki_JP',8],
 ['course','교양','한국인·외국인 학생이 함께 토론해서 정말 재미있었던 영어 강의!',"This class is conducted in English, and both Korean and international students team up for group discussions. 영어가 조금 서툴러도 분위기가 편안해서 강력 추천합니다!",'Sarah_KR',21,{subject:'Global Culture & Communication',professor:'Sarah Kim',rating:5}],
 ['course','전공','실습하면서 배워서 이해가 잘 됐어요 (English slides provided)','HTML부터 JavaScript까지 직접 웹사이트를 만들어보는 수업입니다. 강의 자료가 영어로도 잘 정리되어 있어서 유학생 친구들과 같이 듣기 좋았어요.','코딩새싹',19,{subject:'웹프로그래밍',professor:'김민수',rating:5}],
 ['course','교양','Practical Korean for daily campus life / 실생활에 바로 쓰는 한국어',"Super helpful for ordering food, making friends, and understanding campus notices. The professor is very kind and patient! 한국어 초보에게 정말 유익한 수업이에요.",'Lucas_FR',15,{subject:'Korean for International Students',professor:'이지은',rating:5}],
 ['course','전공','기초 개념을 차근차근 쌓기 좋은 프로그래밍 수업','반복문과 배열, 데이터 구조를 실습 위주로 배웁니다. 질문하면 교수님이 정말 친절하게 설명해 주셔서 전공 입문용으로 추천해요.','배열좋아',13,{subject:'프로그래밍 기초',professor:'박준호',rating:4}],
 ['review','맛집','English menu available & vegetarian friendly! 외국인 친구랑 가기 좋은 곳',"키오스크에 영어 모드가 지원되고 원하는 토핑을 직접 고를 수 있어서 부담 없이 가기 좋습니다. English kiosk is available and you can customize your own bowl!",'점심탐험가',27,{place:'정문 앞 샐러드 & 포케',rating:5}],
 ['review','카페','과제하기 좋은 창가 자리 / Great Wi-Fi & outlets for studying',"테이블이 넓고 자리마다 콘센트가 있어서 팀플 회의하거나 공강 시간에 노트북 하기 최고입니다. Staff are super friendly and they have an English menu too!",'라떼한잔',19,{place:'숭실대 정문 로스터리 카페',rating:5}],
 ['review','시설','조용히 집중하고 싶을 때 추천하는 교내 학습공간','책상 간격이 넓고 조용해서 시험 기간에 노트북 작업하기 좋습니다. 콘센트 자리도 넉넉해요.','집중모드',11,{place:'학생회관 1층 라운지',rating:4}],
 ['meetup','언어교환','[Global Meetup] Korean-English Language Exchange & Coffee ☕',"Let's grab a coffee and practice Korean & English together! All nationalities and language levels are welcome. 언어 실력 상관없이 커피 마시며 편하게 친구 만들어요!",'캠퍼스메이트',16,{place:'학생회관 로비',capacity:6}],
 ['meetup','스터디','[Study Group] Web Programming & Coding Together / 웹프 같이 공부해요',"Working on our web project and assignments together. Both Korean and international students are welcome! 막히는 부분 서로 도와가며 같이 공부해요.",'코딩새싹',11,{place:'중앙도서관 앞',capacity:5}],
 ['meetup','취미','Campus Photo Walk & Street Food / 캠퍼스 사진 산책 & 길거리 음식',"Bring your phone camera and let's explore around campus together! 수업 끝나고 가볍게 산책하며 사진 찍고 맛있는 간식 먹어요.",'Emma_UK',14,{place:'정문 앞',capacity:6}],
 ];
 return rows.map((r,i)=>{
  const d=new Date(now+(i%3+2)*86400000);
  const date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  return {id:'sample-'+i,type:r[0],category:r[1],title:r[2],body:r[3],author:r[4],authorId:'sample-user-'+i,
   createdAt:new Date(now-i*3700000).toISOString(),likes:Array.from({length:r[5]},(_,k)=>'sample-like-'+k),saved:[],sample:false,
   comments:i<4?[{id:'comment-'+i,author:'민지_KR',authorId:'sample-reader',body:'Welcome! 정문 맞은편 카페 영어 메뉴도 있고 콘센트 많아서 추천해요 :)',createdAt:new Date(now-i*3500000).toISOString()}]:[],
   participants:r[0]==='meetup'?['sample-user-'+i,'sample-friend']:[],date,time:'17:00',...r[6]};
 });
}
