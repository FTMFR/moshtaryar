interface OrderDetailsProps {
  customerId: string;
  onBack: () => void;
}

export default function OrderDetails({ customerId, onBack: _onBack }: OrderDetailsProps) {
  return <div>OrderDetails for customer {customerId}</div>;
}
