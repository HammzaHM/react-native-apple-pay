import { Platform } from 'react-native';
import _PaymentRequest from './PaymentRequest';
import { PKPaymentButton } from './PKPaymentButton';

export const ApplePayButton = PKPaymentButton;
export const PaymentRequest = Platform.OS === 'ios' ? _PaymentRequest : () => {};