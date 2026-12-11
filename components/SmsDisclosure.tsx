'use client';

import { useLanguage } from '@/components/LanguageProvider';

/** A2P 10DLC SMS consent disclosure placed near phone number inputs. */
export function SmsDisclosure() {
  const { lang } = useLanguage();

  if (lang === 'es') {
    return (
      <p className="text-xs leading-relaxed text-muted">
        Al ingresar su número de teléfono, acepta recibir mensajes de texto de{' '}
        <strong>La Belle Medspa</strong>. Se pueden aplicar tarifas de mensajes y datos.
        La frecuencia de los mensajes puede variar. Responda AYUDA para obtener más
        información. Puede responder STOP o CANCELAR SUSCRIPCIÓN para darse de baja.
        Consulte nuestra{' '}
        <a
          href="/privacy-policy"
          className="font-medium text-rose underline underline-offset-2 hover:text-plum"
        >
          Política de Privacidad
        </a>{' '}
        para obtener más detalles.
      </p>
    );
  }

  return (
    <p className="text-xs leading-relaxed text-muted">
      By entering your phone number, you agree to receive text messages from{' '}
      <strong>La Belle Medspa</strong>. Message and data rates may apply. Message
      frequency may vary. Reply HELP for more information. You can reply STOP or
      UNSUBSCRIBE to opt out. See our{' '}
      <a
        href="/privacy-policy"
        className="font-medium text-rose underline underline-offset-2 hover:text-plum"
      >
        Privacy Policy
      </a>{' '}
      for more details.
    </p>
  );
}
