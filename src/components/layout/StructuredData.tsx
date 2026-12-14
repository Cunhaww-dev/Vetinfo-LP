import { PRO_PRICE } from '@/lib/pricing';
import { SITE_URL } from '@/lib/site';

// Dados estruturados (schema.org) para o Google entender o produto.
const data = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'VetInfo',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: 'contato@vetinfo.com.br',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'VetInfo',
      url: SITE_URL,
      applicationCategory: 'MedicalApplication',
      operatingSystem: 'Web',
      inLanguage: 'pt-BR',
      description:
        'Prontuário digital veterinário individual, com atendimentos em SOAP, vacinas, medicações e área grátis para o tutor do pet.',
      offers: [
        { '@type': 'Offer', name: 'Inicial', price: '0', priceCurrency: 'BRL' },
        {
          '@type': 'Offer',
          name: 'Pro',
          price: PRO_PRICE.toFixed(2),
          priceCurrency: 'BRL',
        },
      ],
    },
  ],
};

export const StructuredData = () => (
  <script
    type="application/ld+json"
    // O conteúdo é fixo, escrito aqui, sem dado de usuário.
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);
