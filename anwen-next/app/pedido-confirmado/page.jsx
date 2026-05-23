import { Suspense } from 'react';
import ConfirmClient from './ConfirmClient';

export const metadata = {
  title: 'Pedido confirmado · Anwen',
  description: 'Seu pedido Anwen foi confirmado.',
};

export default function PedidoConfirmadoPage() {
  return (
    <Suspense fallback={null}>
      <ConfirmClient />
    </Suspense>
  );
}
