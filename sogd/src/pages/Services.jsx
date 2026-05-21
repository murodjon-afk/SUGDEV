import code  from "../assets/icons/code.png";
import data  from "../assets/icons/data.png";
import design  from "../assets/icons/design.png";
import seo from "../assets/seo.png";
const features = [
  {
    title: "Готовые решения",
    description:
      "Предлагаем эффективные цифровые решения для бизнеса — от идеи до полноценного запуска проекта.",
    image: design,
  },
  {
    title: "Экспертная команда",
    description:
      "Команда специалистов с опытом в разработке, аналитике и цифровых решениях. Работаем точно и в срок.",
    image: code,
  },
  {
    title: "Крутой продукт",
    description:
      "Создаем инновационные продукты, которые помогают бизнесу расти и решать реальные задачи клиентов.",
    image: data,
  },
];
export default function Sevices() {
    return(<>
    
      <section className="w-full min-h-screen flex flex-col items-center justify-around px-4 py-16">

      <div className="w-full md:w-[85%] xl:w-[65%] flex flex-col gap-10">

        {/* TITLE */}
        <div className="flex flex-col gap-5 text-center md:text-left">

          <h1 className="text-blue-950 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight">
            Чем мы занимаемся
          </h1>

          <p className="text-blue-900 text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-relaxed">
            Мы — команда профессионалов, специализирующихся
            на создании веб решений и разработке программного обеспечения.
          </p>

        </div>

        {/* FEATURES */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="
                bg-white
                rounded-3xl
                p-6
                shadow-md
                flex
                flex-col
                gap-5
                hover:scale-[1.02]
                transition-all
                duration-300
              "
            >

              <div className="w-[60px] h-[60px] border-2 border-blue-950 rounded-full flex items-center justify-center">

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-[36px] h-[36px] object-contain"
                />

              </div>

              <h2 className="text-2xl lg:text-3xl text-blue-950 tracking-tight font-semibold">
                {item.title}
              </h2>

              <p className="text-lg font-light tracking-tight text-slate-700 leading-relaxed">
                {item.description}
              </p>

            </div>
          ))}

        </div>

      </div>

      {/* PROJECTS BLOCK */}
      <div className="bg-blue-500 w-full py-12 mt-16 flex items-center justify-center px-4">

        <div className="w-full md:w-[85%] xl:w-[65%] flex flex-col items-start justify-around gap-6">

          <h1 className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold tracking-tighter leading-tight">
            ПОСМОТРИТЕ НА НАШИ ПРОЕКТЫ
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-white font-light tracking-tight leading-relaxed">
            Наши работы — это не просто проекты, это истории успеха,
            и мы гордимся ими. Посмотрите нашу коллекцию,
            и вы убедитесь, как мы помогли другим клиентам
            достичь своих целей и преуспеть в онлайне.
          </p>

          <button
            className="
              w-[200px]
              h-[60px]
              text-white
              text-xl
              border-white
              cursor-pointer
              border-2
              rounded-full
              hover:bg-white
              hover:text-blue-500
              transition-all
              duration-300
            "
          >
            ПЕРЕЙТИ
          </button>

        </div>

      </div>

    </section>

    {/* ===================================================== */}
    {/* SEO BLOCK */}
    {/* ===================================================== */}

    <section className="w-full py-16 flex justify-center bg-white px-4">

      <div className="w-full md:w-[90%] max-w-6xl flex flex-col lg:flex-row items-center gap-10">

        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">

          <div className="w-full rounded-[40px] flex items-center justify-center shadow-md p-6">

            <img
              src={seo}
              alt="seo"
              className="
                w-full
                max-w-[500px]
                h-auto
                object-contain
              "
            />

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 text-center lg:text-left">

          <h2 className="text-3xl sm:text-4xl font-bold text-blue-950 tracking-tight leading-tight">
            ПРОЕКТЫ ЛЮБОЙ СЛОЖНОСТИ
          </h2>

          <div className="flex flex-col gap-4 text-blue-900 text-base sm:text-lg font-medium">

            <p>Разработка веб-сайтов</p>
            <p>Разработка CRM-систем</p>
            <p>Веб-дизайн и UI/UX разработка</p>
            <p>SEO и поисковая оптимизация</p>
            <p>Электронная коммерция и онлайн-магазины</p>
            <p>Веб-хостинг и обслуживание</p>

          </div>

          <button
            className="
              w-full
              sm:w-[300px]
              h-[65px]
              bg-black
              text-white
              text-xl
              sm:text-2xl
              text-center
              rounded-full
              cursor-pointer
              hover:scale-[1.03]
              transition-all
              duration-300
            "
          >
            Заказать Сайт
          </button>

        </div>

      </div>

    </section>
    </>)
}


