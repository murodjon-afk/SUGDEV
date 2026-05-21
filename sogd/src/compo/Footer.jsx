import logo from '../../public/logo.png'; 



export default function Footer() {
    return(<>
     
<footer className='w-[100%] '>

   <div className="w-full bg-blue-500 flex flex-col gap-5 py-10 items-center justify-center ">
    <div className="w-[65%]">
      <h1 className="text-white font-semibold tracking-tighter text-3xl">ЗАКАЖИТЕ СВОЙ САЙТ</h1>
      <p className="text-blue-200 text-[17px] font-semibold max-w-[90%]">Мы свяжемся в течение дня в Telegram или WhatsApp </p>
    </div>
   <form className="flex  gap-6 w-[65%]  ">
  <input
    type="text"
    placeholder="Ваше имя"
    className="w-full bg-transparent border-b-[2px] border-white py-3 text-white placeholder:text-white outline-none"
  />

  <input
    type="tel"
    placeholder="Номер (+998 ** *** ** **)"
    maxLength={17}
    className="w-full bg-transparent border-b-[2px] border-white py-3 text-white placeholder:text-white outline-none"
    onInput={(e) => {
      let value = e.currentTarget.value.replace(/\D/g, "");

      if (value.startsWith("998")) value = value.slice(3);

      let formatted = "+998";

      if (value.length > 0) formatted += " " + value.slice(0, 2);
      if (value.length >= 2) formatted += " " + value.slice(2, 5);
      if (value.length >= 5) formatted += " " + value.slice(5, 7);
      if (value.length >= 7) formatted += " " + value.slice(7, 9);

      e.currentTarget.value = formatted;
    }}
  />
  <button className='bg-black text-white w-[350px] h-[50px] cursor-pointer font-semibold tracking-tighter text-[17px] rounded-full'>Отправить</button>
</form>
   </div>
   <div className="w-[100%] flex flex-col items-center justify-center py-10">
    <div className="flex justify-between w-[65%]  items-center ">
      <div className="flex flex-col gap-1">

          <a href="/" className="text-slate-800 font-medium transition-all duration-300 hover:text-[#0c91fe] underline decoration-transparent hover:decoration-[#0c91fe] decoration-2 underline-offset-8">
    Главная
  </a>
  <a href="/about" className="text-slate-800 font-medium transition-all duration-300 hover:text-[#0c91fe] underline decoration-transparent hover:decoration-[#0c91fe] decoration-2 underline-offset-8">
    О нас
  </a>
  <a href="/portfolio" className="text-slate-800 font-medium transition-all duration-300 hover:text-[#0c91fe] underline decoration-transparent hover:decoration-[#0c91fe] decoration-2 underline-offset-8">
    Портфолио
  </a>
  <a href="/services" className="text-slate-800 font-medium transition-all duration-300 hover:text-[#0c91fe] underline decoration-transparent hover:decoration-[#0c91fe] decoration-2 underline-offset-8">
    Услуги
  </a>
  <a href="/contact" className="text-slate-800 font-medium transition-all duration-300 hover:text-[#0c91fe] underline decoration-transparent hover:decoration-[#0c91fe] decoration-2 underline-offset-8">
    Контакт
  </a>
      </div>
      <div className="flex flex-col gap-3">
           <div 
          className="logo-container " 
          style={{ 
            backgroundImage: `url(${logo})`,
            backgroundSize: 'contain',    
            backgroundRepeat: 'no-repeat', 
            backgroundPosition: 'left center', 
            width: '50px',              
            height: '50px'                
          }}
        ></div>    
        <div className="">
      <h1 className="text-blue-950 font-semibold tracking-tighter text-3xl">+998 (88) 460 65 75</h1>
            <p className="text-black text-[17px] font-semibold max-w-[90%]"> Технологии, которые усиливают ваш бизнес</p>

        </div>
        

      </div>
    </div>
    <div className="w-[65%]  pt-5">
      <h1 className="text-blue-400 font-light tracking-tighter text-xl">© SUGDEV - Все права защищены</h1>
    </div>
   </div>
</footer>
    </>)
}