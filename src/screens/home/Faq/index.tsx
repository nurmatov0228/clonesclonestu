import React, { useEffect, useState } from 'react';
import { Faq } from '../../../libs/types/faq';
import FaqService from '../../../services/FaqService';
import { useGlobals } from '../../../app/hooks/useGlobals';
import { useTranslation } from 'react-i18next';

const FAQ: React.FC = () => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { handleOpenModal } = useGlobals();

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const faqService = new FaqService();
        const fetchedFaqs = await faqService.getFaqs();
        setFaqs(fetchedFaqs);
      } catch {
        setError('Failed to load FAQs. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchFaqs();
  }, []);

  const toggleAccordion = (panel: string) => {
    setExpanded(expanded === panel ? null : panel);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      <h2 className="text-[#FF8225] text-4xl md:text-5xl lg:text-6xl font-medium leading-tight text-left md:text-left sm:text-center mb-6">
        {t('faq.title')}
      </h2>
      <p className="text-left text-[#5E6A6D] md:text-lg lg:text-xl leading-6 md:leading-6 lg:leading-7 w-full md:w-[564px] mb-12">
        {t('faq.subtitle')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* FAQ Accordions */}
        <div className="space-y-4">
          {loading ? (
            <div className="flex justify-center items-center">
              <div className="w-8 h-8 border-4 border-gray-300 border-t-[#FF8225] rounded-full animate-spin"></div>
            </div>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : (
            faqs.map((faq, index) => {
              const panelId = `panel${index}`;
              const isOpen = expanded === panelId;
              return (
                <div
                  key={faq._id}
                  className="border border-gray-300 rounded-[20px] overflow-hidden"
                >
                  <button
                    onClick={() => toggleAccordion(panelId)}
                    className="w-full flex justify-between items-center px-4 py-3 text-[#173B45] font-medium focus:outline-none"
                  >
                    <span>{t('faq.prefix_q')} {faq.faqTitle}</span>
                    <span
                      className="flex items-center justify-center w-8 h-8 border-2 border-[#5E6A6D]/70 rounded-full"
                    >
                      {isOpen ? (
                        <span className="text-[#5E6A6D]/70 font-bold">−</span>
                      ) : (
                        <span className="text-[#5E6A6D]/70 font-bold">+</span>
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 py-3 text-[#5E6A6D]">
                      <span className="text-[#173B45] font-medium">{t('faq.prefix_a')}</span> {faq.faqContent}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Contact Us Box */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center w-[365px] h-[166px] max-w-[365px] border border-gray-300 rounded-[24px] bg-white p-8 text-center sm:max-w-[365px] sm:p-6 xs:max-w-full xs:p-4">
            <h3 className="text-lg font-medium mb-3">{t('faq.contact_prompt')}</h3>
            <button
              onClick={handleOpenModal}
              className="mt-3 bg-[#FF7F00] hover:bg-[#E67E00] text-white rounded-[20px] py-3 px-8 text-base font-medium transition-colors w-full"
            >
              {t('faq.contact_button')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
