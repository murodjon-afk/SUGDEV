import logo from '../public/logo.png'; 
import sites from './assets/sites.png'; 
import landingImg from "./assets/landing.png";
import corporateImg from "./assets/corporate.png";
import shopImg from "./assets/market.png";
import team from "./assets/team.png"
import { motion } from "framer-motion";import { useRef } from "react";
import f1 from "./assets/f1.png";
import f2 from "./assets/f2.png";
import f3 from "./assets/f3.png";
import f4 from "./assets/f4.png";
import f5 from "./assets/f5.png";
const cards = [f1, f2, f3, f4, f5, f1];

const services = [
  {
    title: "Лендинг сайт",
    description:
      "Одностраничный сайт для продвижения услуги, продукта или рекламной кампании. Помогает быстро привлекать клиентов и получать заявки.",
    img: landingImg,
    features: [
      "Уникальный дизайн под ваш бренд",
      "Продуманная структура для продаж",
      "Быстрый запуск и адаптация под все устройства",
    ],
  },
  {
    title: "Корпоративный сайт",
    description:
      "Полноценный сайт компании, который укрепляет доверие и показывает ваш бизнес профессионально.",
    img: corporateImg,
    features: [
      "Разделы о компании, услугах и контактах",
      "Современный адаптивный интерфейс",
      "SEO-оптимизация и удобная навигация",
    ],
  },
  {
    title: "Интернет-магазин",
    description:
      "Онлайн-магазин для продажи товаров с удобным каталогом и системой заказов.",
    img: shopImg,
    features: [
      "Каталог, карточки товаров и корзина",
      "Интеграция оплаты и оформления заказов",
      "Панель управления товарами и заказами",
    ],
  },
];




function App() {


  return (
    <>

<section className="w-full min-h-screen bg-gradient-to-b from-white via-[#7ec1ff] to-[#0c91fe] flex flex-col items-center justify-between px-4 py-10 lg:py-0">
  
  {/* TOP BLOCK */}
  <div className="w-full max-w-[1400px] flex flex-col-reverse lg:flex-row items-center justify-center gap-10 lg:gap-20 mt-10">
    
    {/* TEXT */}
    <div className="flex flex-col w-full lg:w-[45%] gap-4 text-center lg:text-left">
      <h1 className="text-blue-950 font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
        Создаём сайты, которые работают на ваш бизнес.
      </h1>

      <h3 className="text-white font-semibold text-sm sm:text-base md:text-lg leading-relaxed">
        В SUGDEV мы превращаем идеи в современные цифровые решения.
        Продумываем каждый элемент — от визуала до логики — чтобы ваш
        сайт не просто выглядел красиво, а привлекал клиентов,
        усиливал бренд и помогал расти.
      </h3>
    </div>

    {/* IMAGE */}
    <div
      className="
        w-[280px] h-[280px]
        sm:w-[350px] sm:h-[350px]
        md:w-[420px] md:h-[420px]
        lg:w-[500px] lg:h-[500px]
        bg-contain bg-no-repeat bg-center
      "
      style={{
        backgroundImage: `url(${sites})`,
      }}
    ></div>
  </div>

  {/* FORM BLOCK */}
  <div
    className="
      w-full lg:w-[75%]
      bg-white
      min-h-[200px]
      mb-5
      shadow-md
      rounded-[20px]
      flex flex-col lg:flex-row
      justify-between
      items-center
      gap-10
      p-6 md:p-10
    "
  >
    
    {/* LEFT */}
    <div className="flex flex-col gap-5 text-center lg:text-left">
      <div className="flex flex-col gap-2">
        <h1 className="text-blue-950 font-semibold text-3xl md:text-4xl">
          Проконсультироваться
        </h1>

        <p className="text-black text-sm md:text-[15px]">
          Мы свяжемся с вами в течение дня в Telegram или WhatsApp
        </p>
      </div>

      <button className="text-white w-full sm:w-[180px] h-[50px] bg-blue-500 font-semibold text-[18px] rounded-full cursor-pointer hover:bg-blue-600 transition-all duration-300">
        Отправить
      </button>
    </div>

    {/* FORM */}
    <form className="flex flex-col gap-4 w-full lg:max-w-md">
      
      <input
        type="text"
        placeholder="Ваше имя"
        className="
          w-full px-5 py-4 rounded-2xl
          text-blue-900 bg-white/70
          backdrop-blur-md
          border border-white/40
          outline-none
          placeholder:text-blue-500
          shadow-md
          focus:border-blue-500
          focus:ring-2
          focus:ring-blue-300
          transition-all duration-300
        "
      />

      <input
        type="tel"
        placeholder="Номер (+998 ** *** ** **)"
        maxLength={17}
        className="
          w-full px-5 py-4 rounded-2xl
          text-blue-900
          border border-blue-200
          placeholder:text-blue-500
          bg-white/50 backdrop-blur-xl
          shadow-xl outline-none
          focus:border-blue-500
          focus:ring-2
          focus:ring-blue-300
          transition-all duration-300
          bg-[radial-gradient(circle,rgba(59,130,246,0.06)_1px,transparent_1px)]
          bg-[size:18px_18px]
        "
        onInput={(e) => {
          let value = e.currentTarget.value.replace(/\D/g, "");

          if (value.startsWith("998")) value = value.slice(3);

          let formatted = "+998";

          if (value.length > 0)
            formatted += " " + value.slice(0, 2);

          if (value.length >= 2)
            formatted += " " + value.slice(2, 5);

          if (value.length >= 5)
            formatted += " " + value.slice(5, 7);

          if (value.length >= 7)
            formatted += " " + value.slice(7, 9);

          e.currentTarget.value = formatted;
        }}
      />
    </form>
  </div>
</section>


<section className="w-full min-h-screen bg-gradient-to-b from-[#0c91fe] via-[#7ec1ff] to-white flex flex-col items-center justify-start px-4 py-10">

  <div
    className="
      bg-white/60
      w-full lg:w-[85%]
      rounded-[30px]
      backdrop-blur-xl
      p-4 md:p-6 lg:p-8
    "
  >
    
    <div className="w-full h-full flex items-center justify-center">
      
      <div
        className="
          w-full
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-3
          gap-6
        "
      >
        
        {services.map((item, index) => (
          <div
            key={index}
            className="
              min-h-[500px]
              bg-white
              rounded-2xl
              shadow-md
              flex
              flex-col
              items-start
              justify-between
              p-6
              hover:scale-[1.02]
              transition-all
              duration-300
            "
          >

            {/* TOP */}
            <div className="flex flex-col gap-4">
              
              <h1 className="text-blue-950 font-semibold text-[26px] md:text-[30px] leading-tight">
                {item.title}
              </h1>

              <p className="text-black text-sm md:text-[15px] font-light leading-relaxed">
                {item.description}
              </p>

            </div>

            {/* FEATURES */}
            <div className="flex flex-col gap-4 mt-6 w-full">
              {item.features.map((f, i) => (
                <p
                  key={i}
                  className="text-sm md:text-[15px] text-blue-900 font-medium"
                >
                  • {f}
                </p>
              ))}
            </div>

            {/* IMAGE */}
            <div className="w-full flex items-center justify-center mt-8">
              
              <div
                className="
                  bg-contain
                  bg-no-repeat
                  bg-center
                  w-[120px]
                  h-[120px]
                  md:w-[150px]
                  md:h-[150px]
                "
                style={{
                  backgroundImage: `url(${item.img})`,
                }}
              ></div>

            </div>

          </div>
        ))}

      </div>

    </div>

  </div>

</section>


<section className="w-full min-h-screen flex flex-col lg:flex-row px-4 sm:px-8 lg:px-[10%] xl:px-[15%] justify-center gap-8 py-10">

  {/* LEFT SIDE */}
  <div className="flex flex-col w-full lg:w-[45%] items-start justify-start gap-6">
    
    {/* LOGO */}
    <div className="flex items-center gap-3">
      
      <div
        className="
          bg-contain
          bg-no-repeat
          bg-center
          w-[70px]
          h-[70px]
          sm:w-[90px]
          sm:h-[90px]
          lg:w-[100px]
          lg:h-[100px]
        "
        style={{
          backgroundImage: `url(${logo})`,
        }}
      ></div>

      <h1 className="text-[#192652] text-2xl sm:text-3xl font-bold">
        SUGDEV
      </h1>
    </div>

    {/* TITLE */}
    <h1 className="text-blue-900 font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
      Ваш надежный партнер в{" "}
      <span className="text-blue-500">
        разработке Веб-Сайтов
      </span>
    </h1>

    {/* DESCRIPTION */}
    <p className="text-blue-950 text-[15px] sm:text-[17px] font-semibold leading-relaxed">
      SUGDEV — создаём цифровые продукты, которые развивают ваш бизнес.
      Мы проектируем и разрабатываем современные веб-решения, которые
      помогают компаниям расти и выделяться на рынке.

      От корпоративных сайтов и маркетинговых лендингов до онлайн
      магазинов — мы превращаем идеи в эффективные цифровые продукты.

      Мы не просто пишем код — мы создаём инструменты, которые
      приносят результат.
    </p>

  </div>

  {/* RIGHT SIDE */}
  <div
    className="
      bg-gradient-to-r
      from-[#058fff]
      via-[#1479f8]
      to-[#2d50ec]
      w-full
      lg:w-[45%]
      rounded-[30px]
      flex
      items-center
      justify-center
      p-3
    "
  >
    
    <div
      className="
        w-full
        min-h-[600px]
        bg-white
        rounded-[30px]
        flex
        flex-col
        items-center
        justify-between
        p-6
        text-center
      "
    >
      
      <h1 className="text-blue-900 font-semibold tracking-tighter text-2xl sm:text-3xl">
        Специалисты с Опытом
      </h1>

      {/* IMAGE */}
      <div
        className="
          bg-contain
          bg-no-repeat
          bg-center
          w-[250px]
          h-[250px]
          sm:w-[320px]
          sm:h-[320px]
          lg:w-[400px]
          lg:h-[400px]
        "
        style={{
          backgroundImage: `url(${team})`,
        }}
      ></div>

      {/* TEXT */}
      <p className="text-blue-950 text-[15px] sm:text-[17px] font-semibold max-w-[90%] leading-relaxed">
        В SUGDEV мы страстно преданы созданию выдающихся веб-решений,
        которые поднимают ваш бизнес на новый уровень.
      </p>

      {/* BUTTON */}
      <button
        className="
          h-[50px]
          px-6
          rounded-[12px]
          mt-3
          bg-gradient-to-l
          from-[#058fff]
          via-[#1479f8]
          to-[#2d50ec]
          text-white
          font-semibold
          tracking-tight
          hover:scale-[1.05]
          transition-all
          duration-300
          cursor-pointer
        "
      >
        5+ Програмистов
      </button>

    </div>

  </div>

</section>
<section className="w-full min-h-screen flex items-start justify-center p-4 sm:p-6 md:p-8 flex-col gap-6 px-[5%] md:px-[10%] xl:px-[17%] pt-10 overflow-hidden">
  
  {/* HEADER */}
  <div className="flex flex-col md:flex-row justify-between md:items-center w-full gap-4">
    
    <h1 className="text-blue-900 font-bold tracking-tighter leading-tight text-3xl sm:text-4xl xl:text-5xl">
      Современые способы разработки
    </h1>

  </div>

  {/* GRID */}
  <div
    className="
      w-full
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-4
      gap-4
      auto-rows-[180px]
      md:auto-rows-[220px]
    "
  >

    {cards.map((img, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: i * 0.08 }}
        whileHover={{
          y: -10,
          rotate: i % 2 === 0 ? 2 : -2,
          scale: 1.03,
        }}
        viewport={{ once: true }}
        className={`
          rounded-3xl
          p-3 md:p-4
          cursor-pointer
          overflow-hidden

          ${
            i === 0 || i === 5
              ? "sm:col-span-2 bg-indigo-600"
              : ""
          }

          ${i === 1 ? "bg-blue-900" : ""}
          ${i === 2 ? "bg-blue-500" : ""}
          ${i === 3 ? "bg-blue-700" : ""}
          ${i === 4 ? "bg-indigo-500" : ""}
        `}
      >
        
        <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center overflow-hidden shadow-lg">
          
          <motion.img
            src={img}
            alt=""
            className="
              max-w-[70%]
              max-h-[70%]
              md:max-w-[80%]
              md:max-h-[80%]
              object-contain
            "
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.35 }}
          />

        </div>

      </motion.div>
    ))}

  </div>

  {/* BUTTON */}
  <p className="text-blue-950 text-sm md:text-[17px] font-semibold underline cursor-pointer hover:text-blue-600 transition-all duration-300">
    Смотреть все
  </p>

</section>


    </>
  );
}

export default App;

