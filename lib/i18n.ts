/** Chuỗi song ngữ: tiếng Việt (mặc định) + tiếng Anh. */
export type Bi = { vi: string; en: string };

export type Lang = "vi" | "en";

export const LANG_STORAGE_KEY = "ec-lang";

/** Đổi ngôn ngữ hiển thị: chỉ đổi thuộc tính trên <html>, CSS lo phần ẩn/hiện. */
export function setLang(lang: Lang) {
  const root = document.documentElement;
  root.dataset.lang = lang;
  root.lang = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    /* trình duyệt chặn localStorage — bỏ qua */
  }
}

export function getLang(): Lang {
  return document.documentElement.dataset.lang === "en" ? "en" : "vi";
}

/** Script chạy trước khi trang hiển thị để tránh nháy ngôn ngữ. */
export const langBootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('${LANG_STORAGE_KEY}')==='en'){d.dataset.lang='en';d.lang='en';}}catch(e){}})();`;
