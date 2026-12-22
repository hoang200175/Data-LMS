// Chia nội dung một tuần thành các trang nhỏ: mỗi khối khái niệm, câu hỏi nhanh, ô code, tình huống là một trang.
// Không di chuyển phần tử nào trong bài (tránh ảnh hưởng các ô tương tác), chỉ ghi lại phần tử nào thuộc trang nào.

export type LessonPage = {
  slug: string; // dùng làm #hash, giữ nguyên các link cũ như #c-grain
  title: string;
  concept?: HTMLDetailsElement;
  els: HTMLElement[];
};
/** Một nhóm trong mục lục: phần Tổng quan hoặc một <h2> cùng các trang thuộc về nó. */
export type Lesson = { title: string; pages: LessonPage[] };

const clean = (s?: string | null) => (s || '').replace(/\s*(\[\d\]|Trọng tâm|Nên biết|Đọc hiểu|,\s*mức (trọng tâm|nên biết|đọc hiểu))\s*$/, '').trim();

/** Mã ngắn không dấu của một trang (tối đa 40 ký tự), dùng để gắn góp ý vào đúng trang. #c-grain giữ nguyên là c-grain. */
export const pageKey = (slug: string) =>
  slug.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-').slice(0, 40).replace(/^-+|-+$/g, '');

/** id của ô tương tác (Quiz, PythonCell, Situation…) nằm trong thuộc tính props của astro-island. */
function islandId(el: HTMLElement) {
  try { return String(JSON.parse(el.getAttribute('props') || '{}').id?.[1] || ''); } catch { return ''; }
}

export function buildLessons(root: HTMLElement): Lesson[] {
  const lessons: Lesson[] = [];
  let page: LessonPage | undefined;
  // Trang mới chỉ có tiêu đề (h2 hoặc h3) và lời dẫn: khối đầu tiên ngay sau đó được ở chung trang.
  let fresh: '' | 'h2' | 'h3' = '';

  const startPage = (slug: string, title: string, from: '' | 'h2' | 'h3' = '') => {
    page = { slug, title, els: [] };
    fresh = from;
    lessons[lessons.length - 1].pages.push(page);
  };
  const startUnit = (slug: string, title: string) => {
    if (fresh && page) { page.slug = slug || page.slug; page.title = title; fresh = ''; }
    else startPage(slug, title);
  };

  const visit = (el: HTMLElement) => {
    if (el.matches('h2')) {
      lessons.push({ title: clean(el.textContent), pages: [] });
      startPage(el.id, clean(el.textContent), 'h2');
    } else if (el.matches('.review')) {
      // Khung Review chứa hai phần (Tóm tắt, Bài test): chia theo từng phần con bên trong.
      for (const child of el.children) visit(child as HTMLElement);
      return;
    } else if (el.matches('h3')) {
      if (fresh === 'h3') fresh = ''; // mục h3 trước đã có nội dung riêng, không gộp
      startUnit(el.id, clean(el.textContent));
      fresh = 'h3';
    } else if (el.matches('details[data-concept]')) {
      startUnit(el.id, clean(el.querySelector('.c-title')?.textContent));
      page!.concept = el as HTMLDetailsElement;
    } else if (el.matches('astro-island')) {
      const id = islandId(el);
      const cur = page!.els;
      if (el.querySelector('.situation')) startUnit(id, clean(el.querySelector('.sit-title')?.textContent));
      else if (el.querySelector('.quiz')) {
        if (fresh) fresh = '';
        else startPage(id, 'Câu hỏi nhanh');
      } else if (el.querySelector('.cell')) {
        // Ô code theo sau bài đọc hoặc quiz thì sang trang mới; các ô code liền nhau ở chung trang.
        if (fresh) fresh = '';
        else if (page!.concept || cur.some((x) => x.querySelector('.quiz'))) {
          startPage(id, `Thực hành: ${clean(el.querySelector('.cell-title')?.textContent)}`);
        }
      }
    }
    page!.els.push(el);
  };

  lessons.push({ title: 'Tổng quan', pages: [] });
  startPage('tong-quan', 'Tổng quan');
  // Tên tuần (h1) và nhãn thời lượng/duyệt luôn hiện ở trang đầu tiên của tuần.
  const intro = root.querySelector<HTMLElement>(':scope > .week-intro');
  const head = intro ? [...intro.querySelectorAll<HTMLElement>(':scope > h1, :scope > .lesson-meta')] : [];
  for (const el of [...root.children]) {
    if (el === intro) for (const c of [...intro.children]) page!.els.push(c as HTMLElement);
    else visit(el as HTMLElement);
  }
  // "Cách học tuần này" đứng trước "Tổng quan": người học đọc cách học trước rồi mới xem video, slide.
  const how = lessons.findIndex((l) => /^cách học tuần này$/i.test(l.title.normalize('NFC')));
  if (how > 0) {
    const [l] = lessons.splice(how, 1);
    l.pages[0].els.unshift(...head);
    lessons.unshift(l);
  }
  return lessons;
}
