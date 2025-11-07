package com.example.retailbilling.Repository;
import com.example.retailbilling.model.Item;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ItemRepository extends JpaRepository<Item, Long> {}

