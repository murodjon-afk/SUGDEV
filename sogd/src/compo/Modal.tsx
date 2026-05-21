type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Modal({ isOpen, onClose }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 relative w-[500px]">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-2xl"
        >
          ×
        </button>

        {/* Лого */}
        <div
          className="w-[50px] h-[50px] mb-4"
          style={{
            backgroundImage: `url(./logo.png)`,
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "left center",
          }}
        />

        {/* Заголовок */}
        <h2 className="text-xl font-semibold mb-4">
          Заявка на заказ
        </h2>

        {/* Форма */}
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Введите имя"
            className="border rounded-xl px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            type="tel"
            placeholder="Введите контактный номер"
            className="border rounded-xl px-4 py-3 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white rounded-xl py-3 hover:bg-blue-700 transition"
          >
            Отправить данные
          </button>

          <p className="text-sm text-gray-500 text-center">
            Пожалуйста, убедитесь, что правильно ввели данные.
          </p>
        </form>
      </div>
    </div>
  );
}