declare enum PaymentStatus {
    pending = "PENDING",
    success = "SECCESS",
    failed = "FAILED"
}
declare function checkPayment(status: PaymentStatus): void;
