package com.example.retailbilling.Controller;

import com.example.retailbilling.model.PosOrder;
import com.example.retailbilling.Service.OrderService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping
    public List<PosOrder> all() {
        return orderService.getAllOrders();
    }

    @PostMapping
    public PosOrder save(@RequestBody PosOrder order) {
        return orderService.saveOrder(order);
    }
}
