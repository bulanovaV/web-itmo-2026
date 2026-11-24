package ru.itmo.wp.service;

import org.springframework.stereotype.Service;
import ru.itmo.wp.domain.Tag;
import ru.itmo.wp.repository.TagRepository;

@Service
public class TagService {
    private final TagRepository tagRepository;

    public TagService(TagRepository tagRepository) {
        this.tagRepository = tagRepository;
    }

    public Tag findOrCreateTag(String name) {
        Tag tag = tagRepository.findByName(name);

        if (tag == null) {
            tag = new Tag();
            tag.setName(name);
            tag = tagRepository.save(tag);
        }

        return tag;
    }

}
