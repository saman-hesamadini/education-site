// "use client";

// import { CKEditor } from "@ckeditor/ckeditor5-react";
// import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

// export default function CKEditorComponent({ data, onChange }) {
//   return (
//     <CKEditor
//       editor={ClassicEditor}
//       data={data}
//       onChange={(event, editor) => {
//         const data = editor.getData();
//         onChange(data);
//       }}
//       config={{
//         language: "fa",
//         direction: "rtl",
//         // می‌تونی toolbar و تنظیمات دیگه رو اینجا اضافه کنی
//       }}
//     />
//   );
// }

"use client";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  ClassicEditor,
  Essentials,
  Paragraph,
  Bold,
  Italic,
  Link,
  List,
  Heading,
} from "ckeditor5";

import "ckeditor5/ckeditor5.css";

export default function CKEditorComponent({ data, onChange }) {
  return (
    <CKEditor
      editor={ClassicEditor}
      data={data || ""}
      onChange={(event, editor) => {
        onChange(editor.getData());
      }}
      config={{
        licenseKey: "GPL",
        plugins: [Essentials, Paragraph, Bold, Italic, Link, List, Heading],
        toolbar: [
          "undo",
          "redo",
          "|",
          "heading",
          "|",
          "bold",
          "italic",
          "|",
          "link",
          "bulletedList",
          "numberedList",
        ],
        language: {
          ui: "fa",
          content: "fa",
        },
      }}
    />
  );
}
