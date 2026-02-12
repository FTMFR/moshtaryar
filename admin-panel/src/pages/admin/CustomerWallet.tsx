interface CustomerWalletProps {
  customerId: string;
  onBack: () => void;
}

export default function CustomerWallet({ customerId, onBack: _onBack }: CustomerWalletProps) {
  return <div>CustomerWallet for customer {customerId}</div>;
}
