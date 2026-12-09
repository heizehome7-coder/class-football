// Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹)에서 복사한 값을 아래에 붙여 넣으세요.
// 이 값들은 공개돼도 괜찮아요. 실제 보안은 firestore.rules가 지켜 줘요.
export const firebaseConfig = {
  apiKey: "AIzaSyCqpTMA_4Tb3tzElE7jVP6LQqLygSSSIq8",
  authDomain: "class-football.firebaseapp.com",
  projectId: "class-football",
  storageBucket: "class-football.firebasestorage.app",
  messagingSenderId: "723217763894",
  appId: "1:723217763894:web:a1e65a487ba013abc9d297",
  measurementId: "G-C1689VTFV5"
};

// 기록을 추가·수정할 수 있는 관리자 구글 이메일 (firestore.rules와 똑같이 적기)
export const ADMINS = [
  "여기에-관리자이메일@gmail.com"
];
