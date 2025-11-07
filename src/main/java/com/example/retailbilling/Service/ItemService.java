package com.example.retailbilling.Service;

import com.example.retailbilling.model.Item;
import com.example.retailbilling.Repository.ItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.*;
import java.nio.file.*;
import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;

    public ItemService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    public Item createItem(Item item, MultipartFile image, String uploadDir) throws IOException {
        if (image != null && !image.isEmpty()) {
            Files.createDirectories(Paths.get(uploadDir));
            String filename = System.currentTimeMillis() + "-" + image.getOriginalFilename();
            Path out = Paths.get(uploadDir).resolve(filename);
            try (InputStream in = image.getInputStream()) {
                Files.copy(in, out, StandardCopyOption.REPLACE_EXISTING);
            }
            item.setImagePath(out.toString());
        }
        return itemRepository.save(item);
    }

    public Item updateItem(Long id, Item item) {
        item.setId(id);
        return itemRepository.save(item);
    }

    public void deleteItem(Long id) {
        itemRepository.deleteById(id);
    }
}
