interface CustomerDetailsProps {
  customerId: string;
  onBack: () => void;
}

export default function CustomerDetails({ customerId, onBack: _onBack }: CustomerDetailsProps) {
  return <div>CustomerDetails for customer {customerId}</div>;
}
