package ru.itmo.wp.form;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class PostCredentials {
    @NotBlank
    private String title;

    @NotBlank
    private String text;

    private String tagsText;

    public List<@Pattern(
            regexp = "[a-zA-Z]+",
            message = "Tags must contain only Latin letters"
    ) @Size(max = 60) String> getTags() {
        if (tagsText == null || tagsText.trim().isEmpty()) {
            return Collections.emptyList();
        }

        return Arrays.asList(tagsText.trim().split("\\s+"));
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public String getTagsText() {
        return tagsText;
    }

    public void setTagsText(String tagsText) {
        this.tagsText = tagsText;
    }
}