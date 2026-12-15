import { PRO_PRICE } from '@/lib/pricing';
import { SITE_URL } from '@/lib/site';

// Dados estruturados (schema.org) para o Google entender o produto.
const data = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      // Nome do site no resultado do Google (no lugar de "vetinfo.com.br")
      '@type': 'WebSite',
      name: 'VetInfo',
      alternateName: ['Vet Info', 'vetinfo.com.br'],
      url: `${SITE_URL}/`,
      inLanguage: 'pt-BR',
    },
    {
      '@type': 'Organization',
      name: 'VetInfo',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: 'contato@vetinfo.com.br',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'contato@vetinfo.com.br',
        availableLanguage: 'Portuguese',
      },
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
