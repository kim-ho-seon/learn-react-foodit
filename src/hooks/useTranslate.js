import {useLocale} from "../contexts/LocaleContext";

const dict = {
  ko: {
    // 버튼
    "confirm button": "확인",
    "cancel button": "취소",
    "edit button": "수정",
    "delete button": "삭제",
    "create button": "추가하기",
    "load more": "더보기",
    "submit button": "작성완료",
    close: "닫기",

    // 정렬
    "sort by latest": "최신순",
    "sort by calories": "칼로리순",

    // 모달 title
    "edit calories": "칼로리 수정하기",
    "add calories": "칼로리 기록하기",

    // 입력 필드 placeholder
    "enter food name placeholder": "음식 이름",
    "enter calories placeholder": "칼로리 (Kcal)",
    "enter content placeholder": "내용을 작성해 주세요",

    // 언어 선택
    language: "한국어",

    // footer
    "terms of service": "서비스 이용약관",
    "privacy policy": "개인정보 처리방침",

    "search placeholder": "검색어를 입력해주세요",
    "current language": "현재언어",
  },
  en: {
    // Button
    "confirm button": "OK",
    "cancel button": "Cancel",
    "edit button": "Edit",
    "delete button": "Delete",
    "create button": "Create",
    "load more": "Load More",
    "submit button": "Submit",
    close: "Close",

    // Sorting
    "sort by latest": "Latest",
    "sort by calories": "Calories",

    // Modal title
    "edit calories": "Edit Calories",
    "add calories": "Add Calories",

    // Input field placeholder
    "enter food name placeholder": "Food name",
    "enter calories placeholder": "Calories",
    "enter content placeholder": "Enter content",

    // Language selection
    language: "English",

    // Footer
    "terms of service": "Terms of Service",
    "privacy policy": "Privacy Policy",

    "search placeholder": "Search",
    "current language": "Language",
  },
};

export default function useTranslate() {
  const locale = useLocale();
  const translate = (key) => dict[locale]?.[key] || "";
  return translate;
}
