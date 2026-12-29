// import sanitizeHtml from "sanitize-html";

// const CourseDescription = ({ fullDescription }) => {

//   // Sanitize HTML از CKEditor — جلوگیری از XSS
//   const cleanHtml = sanitizeHtml(fullDescription, {
//     allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "h1", "h2"]),
//     allowedAttributes: {
//       ...sanitizeHtml.defaults.allowedAttributes,
//       img: ["src", "alt", "width", "height"],
//       a: ["href", "target", "rel"],
//     },
//     selfClosing: ["img", "br", "hr"],
//     transformTags: {
//       a: (tagName, attribs) => ({
//         tagName: "a",
//         attribs: {
//           ...attribs,
//           target: "_blank",
//           rel: "noopener noreferrer",
//         },
//       }),
//     },
//   });

//   return (
//     <section className="mt-17 pb-6 mx-18">
//       <h2 className="mb-7.5 font-bold text-2xl border-r-20 border-[#10b981] py-0 px-5">
//         توضیحات کامل دوره
//       </h2>
//       <div
//         dangerouslySetInnerHTML={{ __html: cleanHtml }}
//         className="leading-8 text-justify mb-10"
//       />
//     </section>
//   );
// };

// export default CourseDescription;

import sanitizeHtml from "sanitize-html";
import { FaBookOpen } from "react-icons/fa6";

const CourseDescription = ({ fullDescription }) => {
  const cleanHtml = sanitizeHtml(fullDescription || "", {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "h1", "h2"]),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      img: ["src", "alt", "width", "height"],
      a: ["href", "target", "rel"],
    },
    selfClosing: ["img", "br", "hr"],
    transformTags: {
      a: (tagName, attribs) => ({
        tagName: "a",
        attribs: {
          ...attribs,
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }),
    },
  });

  return (
    <section className="mt-14 md:mt-20 mx-5 md:mx-10 lg:mx-18 pb-8">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-7">
        <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-liner-to-br from-blue-500 to-violet-600 text-white shadow-md shadow-blue-500/20">
          <FaBookOpen size={21} />
        </div>

        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800">
            توضیحات کامل دوره
          </h2>

          <p className="text-sm text-slate-400 mt-1">
            آشنایی بیشتر با محتوای این دوره آموزشی
          </p>
        </div>
      </div>

      {/* Description Content */}
      <div
        className="
        bg-white
        border border-slate-200
        rounded-3xl
        shadow-sm
        p-5 md:p-8 lg:p-10
      "
      >
        <div
          dangerouslySetInnerHTML={{ __html: cleanHtml }}
          className="
            course-description-content
            text-slate-600
            text-sm md:text-base
            leading-9
            text-justify
            wrap-break-words
          "
        />
      </div>
    </section>
  );
};

export default CourseDescription;
