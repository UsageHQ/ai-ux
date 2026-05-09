import { Callout } from 'fumadocs-ui/components/callout';
import { MessageCircle } from 'lucide-react';
import React from 'react';

export const MessengerPromotion = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <a
      href='https://m.me/rezzapage'
      target='_blank'
      rel='noopener noreferrer'
      className='block no-underline'
    >
      <Callout type='info' icon={<MessageCircle className='h-4 w-4' />}>
        {children}
      </Callout>
    </a>
  );
};
