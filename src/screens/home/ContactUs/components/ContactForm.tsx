import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Instagram from '../../../../assets/contact/instagram.svg';
import Telegram from '../../../../assets/contact/Telegram.svg';
import Contact from '../../../../assets/contact/concact.svg';
import Email from '../../../../assets/contact/Email.svg';
import { MessageInput } from '../../../../libs/types/message';
import MessageService from '../../../../services/MessageService';

export default function ContactForm() {
  const { t } = useTranslation();
  const messageService = new MessageService();
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [messageStatus, setMessageStatus] = useState<string | null>(null);
  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = async () => {
    const input: MessageInput = { fullName: name, phone: phoneNumber };
    try {
      await messageService.createMessage(input);
      setName('');
      setPhoneNumber('');
      setMessageStatus(t('contact_form.success'));
      setShowAlert(true);
    } catch {
      setMessageStatus(t('contact_form.error'));
      setShowAlert(true);
    }
    setTimeout(() => setShowAlert(false), 6000);
  };

  const contactItems = [
    { href: 'https://www.instagram.com/studify.uz', img: Instagram, text: t('contact_form.instagram'), username: '@studify.uz' },
    { href: 'https://t.me/studify_uz', img: Telegram, text: t('contact_form.telegram'), username: '@studify_uz' },
    { href: 'mailto:info@studify.uz', img: Email, text: t('contact_form.email'), username: 'info@studify.uz' },
    { href: 'tel:+998886581000', img: Contact, text: t('contact_form.contact_number'), username: '+998 88 658 1000' },
  ];

  return (
    <div className="flex flex-col lg:flex-row w-full max-w-[900px] rounded-lg overflow-hidden">
      {/* Form */}
      <div className="bg-white rounded-[20px] flex flex-col justify-center w-full lg:w-2/5 mx-5 my-3 lg:my-0 px-8 py-6 lg:mr-10">
        <h3 className="text-[#FF8225] text-2xl lg:text-[24px] font-medium leading-8 mb-8">
          {t('contact_form.title')}
        </h3>
        <input
          type="text"
          placeholder={t('contact_form.name_label')}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-4 p-4 rounded-[20px] border border-gray-300 focus:border-[#FF8225] focus:outline-none"
        />
        <input
          type="text"
          placeholder={t('contact_form.phone_label')}
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className="w-full mb-4 p-4 rounded-[20px] border border-gray-300 focus:border-[#FF8225] focus:outline-none"
        />
        <button
          onClick={handleSubmit}
          className="bg-[#f58634] text-white rounded-[20px] py-4 mt-6 w-full hover:bg-orange-600 transition-colors"
        >
          {t('contact_form.send_button')}
        </button>
        {showAlert && messageStatus && (
          <div
            className={`mt-4 p-4 rounded-md text-white ${
              messageStatus === t('contact_form.success') ? 'bg-green-500' : 'bg-red-500'
            }`}
          >
            {messageStatus}
          </div>
        )}
      </div>

      {/* Contact Info */}
      <div className="flex flex-col justify-center w-full lg:w-2/5 mx-5 my-3 lg:my-0">
        {contactItems.map((item, index) => (
          <a
            key={index}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center bg-white rounded-[20px] p-4 mb-2 hover:bg-gray-100 transition-colors"
          >
            <img src={item.img} alt={item.username} className="mr-3" />
            <div>
              <p className="text-[#5E6A6D] text-base">{item.text}</p>
              <p className="text-[#173B45] font-semibold text-lg">{item.username}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
