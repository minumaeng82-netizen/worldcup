// =====================================================================
// Supabase 공통 설정 파일 (config.js)
// index.html(학생용)과 admin.html(관리자용)에서 함께 불러옵니다.
// =====================================================================
window.APP_CONFIG = {
  SUPABASE_URL: "https://kpzqwrbtxvsekhvojscc.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_a9Z-Whm0iSynqs1chOJilA_cx3HLuBL",
  STORAGE_BUCKET: "tournament-images",
  // 관리자 페이지 기본 비밀번호 (admin.html 접속 시 확인)
  ADMIN_PASSWORD: "ektn5759!!",
  // 이미지 초경량 압축 설정 (무료 플랜 Egress 및 Storage 절약용)
  IMAGE_MAX_SIZE: 360,   // 최대 가로/세로 360px
  IMAGE_QUALITY: 0.72    // WebP/JPEG 압축 품질 (장당 약 15~35KB)
};
