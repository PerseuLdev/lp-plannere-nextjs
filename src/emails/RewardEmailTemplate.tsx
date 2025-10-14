// Em: src/emails/RewardEmailTemplate.tsx

import * as React from 'react';

// Definimos a interface para as propriedades
interface RewardEmailTemplateProps {
  productUrl: string;
}

// Usamos uma declaração de função normal, que é síncrona por padrão
export function RewardEmailTemplate({ productUrl }: RewardEmailTemplateProps) {
  return (
    <div>
      <h1>Parabéns por completar nosso quiz! 🥳</h1>
      <p>
        Estamos muito felizes em ter você por aqui. Como prometido, aqui está o seu acesso exclusivo.
      </p>
      <p>
        Clique no botão abaixo para acessar seu material:
      </p>
      <a
        href={productUrl}
        target="_blank"
        style={{
          display: 'inline-block',
          padding: '14px 28px',
          margin: '20px 0',
          fontSize: '16px',
          fontWeight: 'bold',
          color: '#ffffff',
          backgroundColor: '#7c3aed',
          textDecoration: 'none',
          borderRadius: '8px',
        }}
      >
        Acessar meu Prêmio
      </a>
      <p>
        Esperamos que este material te ajude a alcançar seus objetivos!
      </p>
      <hr />
      <p style={{ fontSize: '12px', color: '#666666' }}>
        Com carinho,  

        Equipe Plannere
      </p>
    </div>
  );
}

// É uma boa prática exportar o componente como default também
export default RewardEmailTemplate;
