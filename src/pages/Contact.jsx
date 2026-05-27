const Contact = () => {
  return (
    <div
      className="w-full bg-white flex flex-col gap-5"
      style={{
        maxWidth: 800,
        borderRadius: 16,
        border: '1px solid #E5E7EB',
        padding: '32px 24px',
      }}
    >
      <h1 className="font-lato font-bold text-[28px] leading-[36px] text-[#184A61]">
        Contact Us
      </h1>

      <p className="font-lato text-[14px] leading-[22px] text-gray-600">
        We'd love to hear from you! If you have any questions, feedback, or need support, feel free to reach out to us.
      </p>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-lato font-bold text-[14px] text-[#184A61]">Email</span>
          <span className="font-lato text-[14px] text-gray-600">support@woliba.io</span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-lato font-bold text-[14px] text-[#184A61]">Website</span>
          <span className="font-lato text-[14px] text-gray-600">www.woliba.io</span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-lato font-bold text-[14px] text-[#184A61]">Address</span>
          <span className="font-lato text-[14px] text-gray-600">Woliba Inc., United States</span>
        </div>
      </div>
    </div>
  );
};

export default Contact;
