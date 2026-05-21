export default function Contact() {
  const contactData = [
    {
      title: "Связаться с нами",
      items: [
        {
          value: "+998 (90) 504-74-94",
          desc: "По вопросам услуг",
        },
        {
          value: "ПН-СБ 09:00-19:00",
          desc: "Рабочее время:",
        },
      ],
    },
    {
      title: "Адрес",
      items: [
        {
          value: "Буюк Ипак Йули 52, Самарканд, Узбекистан",
          desc: "Наш офис",
        },
      ],
    },
    {
      title: "Соц.сети",
      items: [
        { value: "Instagram" },
        { value: "Telegram" },
      ],
    },
  ];

  return (
   <section className="w-full py-20 px-4 sm:px-6 lg:px-10">
      
      <div className="w-full md:w-[85%] xl:w-[65%] mx-auto flex flex-col gap-14">

        {/* TOP */}
        <div className="flex flex-col gap-6 text-center md:text-left">

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-950 leading-tight">
            Контакты
          </h1>

          <p className="text-lg sm:text-xl text-blue-500 max-w-xl leading-relaxed mx-auto md:mx-0">
            Позвоните нам и мы ответим на все ваши вопросы
          </p>

          <button
            className="
              w-full
              sm:w-fit
              px-8
              py-4
              bg-black
              cursor-pointer
              text-white
              rounded-full
              hover:opacity-90
              hover:scale-[1.02]
              transition-all
              duration-300
            "
          >
            ПОЗВОНИТЬ
          </button>

        </div>

        {/* CONTACT BLOCKS */}
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-10
          "
        >

          {contactData.map((block, index) => (
            <div
              key={index}
              className="
                flex
                flex-col
                gap-8
                bg-white
                rounded-3xl
                p-6
                shadow-md
                hover:scale-[1.02]
                transition-all
                duration-300
              "
            >

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-950">
                {block.title}
              </h2>

              <div className="flex flex-col gap-8">

                {block.items.map((item, i) => (
                  <div key={i} className="flex flex-col gap-2">

                    <p className="text-lg sm:text-xl lg:text-2xl font-semibold leading-snug text-slate-800 break-words">
                      {item.value}
                    </p>

                    {item.desc && (
                      <p className="text-gray-400 text-sm sm:text-base lg:text-lg">
                        {item.desc}
                      </p>
                    )}

                  </div>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}