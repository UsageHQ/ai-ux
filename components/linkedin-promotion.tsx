import { Callout } from 'fumadocs-ui/components/callout';
import { Linkedin } from 'lucide-react';
import React from 'react';

export const LinkedInPromotion = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <a
      href='https://www.linkedin.com/company/rezza-inc/'
      target='_blank'
      rel='noopener noreferrer'
      className='block no-underline'
    >
      <Callout type='info' icon={<Linkedin className='h-4 w-4' />}>
        {children}
      </Callout>
    </a>
  );
};
