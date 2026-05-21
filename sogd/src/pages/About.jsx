import bgabout from "../assets/bgabout.png"
import autor1 from "../assets/autors/autor1.png";
import autor2 from "../assets/autors/autor2.png";
import autor3 from "../assets/autors/autor3.png";
import autor4 from "../assets/autors/autor4.png";
import autor5 from "../assets/autors/autor5.png";
export default function About() {
const team = [
  {
    name: "Мустафаев Мурод",
    role: "Исполнительный директор",
    image: autor1,
  },
  {
    name: "Одилджонов Исмоил",
    role: "Frontend разработчик",
    image: autor2,
  },
  {
    name: "Ашрапов Самир",
    role: "Frontend разработчик",
    image: autor3,
  },
  {
    name: "Рустамов Самир",
    role: "Frontend разработчик",
    image: autor4,
  },
  {
    name: "Ойбеков Ойбек ",
    role: "Frontend разработчик",
    image: autor5,
  },
];
  const features = [
  {
    image: "https://wonderlic.com/wp-content/uploads/2025/09/imporving-team-dynamics-hero.webp",
    title: "Экспертность в Разработке сайтов",
    text: "Мы объединяем опыт и страсть, предоставляя выдающиеся решения в мобильной разработке, веб-дизайне и создании телеграм-ботов. Наша команда экспертов знакома с разными отраслями, что позволяет адаптировать каждый проект под уникальные потребности вашего бизнеса. Доверьтесь нам для инновационных и эффективных решений в вашей сфере."
  },
  {
    image: "https://thepersimmongroup.com/wp-content/uploads/2025/04/Strategy-Meeting-Web.webp",
    title: "Сильный проектный менеджмент",
    text: "Мы ценим каждый проект и гарантируем его успешную реализацию благодаря сильному проектному менеджменту. Наш подход обеспечивает эффективное планирование, строгий контроль и внимание к деталям на каждом этапе разработки. Доверьтесь нам как надежному партнеру в мире веб-технологий."
  },
  {
    image: "https://martech.org/wp-content/uploads/2024/03/Martech-in-the-age-of-AI-and-personalization-800x450.png",
    title: "Высокий уровень специалистов",
    text: "В DOT LABS мы гордимся высоким уровнем наших специалистов. Команда состоит из опытных профессионалов, готовых применить знания и креативность для успешной реализации ваших проектов. Рассчитывайте на нас для достижения сильных результатов в веб-разработке и мобильных технологиях."
  }
];
  return (
   <>
      <section className="w-full min-h-screen flex flex-col items-center justify-around px-4 py-16">

      <div className="w-full md:w-[85%] xl:w-[65%] flex flex-col gap-5 text-center md:text-left">

        <h1 className="text-3xl sm:text-4xl lg:text-5xl text-shadow-blue-950 font-semibold tracking-tighter leading-tight">
          <span className="text-blue-500">
            Наша цель
          </span>{" "}
          — помочь вам достичь онлайн-успеха,
          предоставляя инновационные решения и высокий уровень профессионализма.
        </h1>

        <p className="text-lg sm:text-xl lg:text-[25px] text-blue-500 font-normal tracking-tight">
          SUGDEV — Ваш надежный партнер в веб-разработке
        </p>

      </div>

      {/* FEATURES */}
      <div className="w-full md:w-[85%] xl:w-[65%] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">

        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-md flex flex-col hover:scale-[1.02] transition-all duration-300"
          >

            <img
              src={item.image}
              alt={item.title}
              className="w-full h-[220px] object-cover"
            />

            <div className="p-5 flex flex-col gap-3 flex-1">

              <h2 className="text-2xl lg:text-3xl font-bold text-blue-900 leading-tight">
                {item.title}
              </h2>

              <p className="text-gray-600 text-sm leading-relaxed">
                {item.text}
              </p>

            </div>

          </div>
        ))}

      </div>

    </section>

    {/* ===================================================== */}
    {/* PRINCIPLES */}
    {/* ===================================================== */}

    <section
      className="w-full min-h-[75vh] bg-cover bg-center flex flex-col items-center justify-center gap-5 px-4 py-16"
      style={{ backgroundImage: `url(${bgabout})` }}
    >

      <div className="w-full md:w-[85%] xl:w-[65%] flex flex-col gap-10">

        <h1 className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold tracking-tighter text-center md:text-left">
          НАШИ ПРИНЦИПЫ
        </h1>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md text-white">
            <p className="text-base md:text-lg leading-relaxed">
              1. Всегда искренны с клиентами. Слышим, предлагаем и стараемся быть гибкими.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md text-white">
            <p className="text-base md:text-lg leading-relaxed">
              2. Нацелены не только на качественный результат, но и на комфортный процесс.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md text-white">
            <p className="text-base md:text-lg leading-relaxed">
              3. Не берем проекты с политическим подтекстом.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md text-white">
            <p className="text-base md:text-lg leading-relaxed">
              4. Не участвуем в непрозрачных схемах и фиктивных проектах.
            </p>
          </div>

        </div>

      </div>

    </section>

    {/* ===================================================== */}
    {/* TEAM */}
    {/* ===================================================== */}

    <section className="w-full min-h-[75vh] flex flex-col items-center justify-center gap-10 px-4 py-16">

      <div className="w-full md:w-[85%] xl:w-[65%] flex flex-col gap-10">

        <h1 className="text-3xl sm:text-4xl lg:text-5xl text-blue-950 font-semibold tracking-tighter text-center md:text-left">
          КОМАНДА ФРОНТЕНДЕРОВ
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5">

          {team.map((member, index) => (
            <div
              key={index}
              className="group bg-blue-100 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
            >

              <img
                src={member.image}
                alt={member.name}
                className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full object-cover border-4 border-blue-500 shadow-lg group-hover:scale-110 transition"
              />

              <h3 className="mt-5 text-xl lg:text-2xl font-semibold text-blue-950">
                {member.name}
              </h3>

              <p className="text-blue-600 text-sm lg:text-base">
                {member.role}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
   </>
  );
}
