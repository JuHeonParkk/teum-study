// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15", // Nuxt 호환성 동작 기준 날짜
  devtools: { enabled: true }, // 개발 도구 활성화

  css: ["~/assets/css/main.css"], // 전역 CSS 파일 등록

  app: {
    // 브라우저 제목, 메타 정보 설정
    head: {
      title: "틈학습",
      meta: [
        {
          name: "description",
          content: "하루 10분, 프론트엔드 개발 지식을 채우는 시간",
        },
        {
          name: "theme-color",
          content: "#245744",
        },
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1, maximum-scale=1",
        },
      ],
    },
  },
});
