package ru.itmo.wp.domain;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.Id;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;


@Entity
public class Tag {
    @Id
    @GeneratedValue
    private long id;

    @NotBlank
    @Size(min = 1, max = 60)
    @Column(unique = true)
    private String name;

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public @NotBlank @Size(min = 1, max = 60) String getName() {
        return name;
    }

    public void setName(@NotBlank @Size(min = 1, max = 60) String name) {
        this.name = name;
    }
}
