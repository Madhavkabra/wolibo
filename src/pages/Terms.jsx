const Terms = () => {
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
        Terms of Use
      </h1>

      <p className="font-lato text-[14px] leading-[22px] text-gray-600">
        Welcome to Woliba. By accessing or using our platform, you agree to be bound by these Terms of Use. Please read them carefully before using our services.
      </p>

      <h2 className="font-lato font-bold text-[18px] text-[#184A61]">1. Acceptance of Terms</h2>
      <p className="font-lato text-[14px] leading-[22px] text-gray-600">
        By creating an account or using any part of the Woliba platform, you acknowledge that you have read, understood, and agree to be bound by these Terms of Use and our Privacy Policy.
      </p>

      <h2 className="font-lato font-bold text-[18px] text-[#184A61]">2. Use of Services</h2>
      <p className="font-lato text-[14px] leading-[22px] text-gray-600">
        Woliba provides wellness challenges, fitness content, recipe videos, and daily tips to support your health goals. You agree to use the platform only for lawful purposes and in accordance with these terms.
      </p>

      <h2 className="font-lato font-bold text-[18px] text-[#184A61]">3. Account Responsibilities</h2>
      <p className="font-lato text-[14px] leading-[22px] text-gray-600">
        You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify Woliba immediately of any unauthorized use.
      </p>

      <h2 className="font-lato font-bold text-[18px] text-[#184A61]">4. Privacy</h2>
      <p className="font-lato text-[14px] leading-[22px] text-gray-600">
        Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your personal information. By using Woliba, you consent to our data practices as described in the Privacy Policy.
      </p>

      <h2 className="font-lato font-bold text-[18px] text-[#184A61]">5. Changes to Terms</h2>
      <p className="font-lato text-[14px] leading-[22px] text-gray-600">
        Woliba reserves the right to modify these Terms of Use at any time. Continued use of the platform after changes constitutes acceptance of the updated terms.
      </p>
    </div>
  );
};

export default Terms;
