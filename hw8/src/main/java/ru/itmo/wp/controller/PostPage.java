
package ru.itmo.wp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import ru.itmo.wp.domain.Comment;
import ru.itmo.wp.domain.Post;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.repository.CommentRepository;
import ru.itmo.wp.service.PostService;

import javax.servlet.http.HttpSession;

@Controller
public class PostPage extends Page {
    private final PostService postService;
    private final CommentRepository commentRepository;

    public PostPage(PostService postService,
                    CommentRepository commentRepository) {
        this.postService = postService;
        this.commentRepository = commentRepository;
    }

    @GetMapping("/post/{id}")
    public String getPost(Model model, @PathVariable String id) {
        Long correctId;
        try {
            correctId = Long.parseLong(id);
        } catch (NumberFormatException e) {
            correctId = null;
        }
        Post post = postService.findByPostId(correctId);
        if (post != null) {
            model.addAttribute("post", post);
            model.addAttribute("comments", commentRepository.findByPostIdOrderByCreationTimeAsc(correctId));
        }
        return "PostPage";
    }

    @PostMapping("/post/{id}")
    public String addComment(HttpSession session,
                             @PathVariable String id,
                             @RequestParam String text, Model model) {

        Long correctId;
        try {
            correctId = Long.parseLong(id);
        } catch (NumberFormatException e) {
            correctId = null;
        }

        Post post = postService.findByPostId(correctId);

        if (post != null) {
            User user = getUser(session);
            if (user != null) {
                Comment comment = new Comment();
                comment.setPost(post);
                comment.setUser(user);
                comment.setText(text);
                commentRepository.save(comment);
                model.addAttribute("post", post);
                model.addAttribute("comments", commentRepository.findByPostIdOrderByCreationTimeAsc(correctId));

            }
        }
        return "PostPage";
    }
}
