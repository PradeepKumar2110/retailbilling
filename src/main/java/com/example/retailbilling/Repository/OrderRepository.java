package com.example.retailbilling.Repository;
import com.example.retailbilling.model.PosOrder;
import org.springframework.data.jpa.repository.JpaRepository;
public interface OrderRepository extends JpaRepository<PosOrder, Long> {}

