package com.yogacenter.controller;

import com.yogacenter.model.Payment;
import com.yogacenter.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @GetMapping
    public ResponseEntity<List<Payment>> getAllPayments() {
        return ResponseEntity.ok(paymentService.getAllPayments());
    }

    @GetMapping("/member/{memberId}")
    public ResponseEntity<List<Payment>> getMemberPayments(@PathVariable Long memberId) {
        return ResponseEntity.ok(paymentService.getMemberPayments(memberId));
    }

    @PostMapping
    public ResponseEntity<Payment> createPayment(@Valid @RequestBody Payment payment) {
        return ResponseEntity.status(HttpStatus.CREATED).body(paymentService.createPayment(payment));
    }
    
    @GetMapping("/revenue/last-month")
    public ResponseEntity<BigDecimal> getLastMonthRevenue() {
        return ResponseEntity.ok(paymentService.getLastMonthRevenue());
    }
}
