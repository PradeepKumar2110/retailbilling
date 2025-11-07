package com.example.retailbilling.Service;

import com.example.retailbilling.model.PosOrder;
import com.example.retailbilling.Repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    private final OrderRepository repo;

    public OrderService(OrderRepository repo) {
        this.repo = repo;
    }

    public List<PosOrder> getAllOrders() {
        return repo.findAll();
    }

    public PosOrder saveOrder(PosOrder order) {
        return repo.save(order);
    }
}

