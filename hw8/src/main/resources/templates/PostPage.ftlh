
<#import "commons.ftlh" as c>

<@c.page>
    <div class="currentPost">
        <div class="info">Post Info</div>
        <#if post??>
            <@c.post post=post/>
            <h3>Комментарии</h3>
            <#list comments as comment>
                <div class="comment">
                    <strong>${comment.user.login}</strong>
                    <p>${comment.text}</p>
                </div>
            <#else>
                <p>Пока нет комментариев.</p>
            </#list>
            <#if user??>
                <form method="post" action="/post/${post.id}">
                    <textarea name="text" required></textarea>
                    <button type="submit">Отправить</button>
                </form>
            </#if>
        <#else>
            <p>No such post</p>
        </#if>
    </div>
</@c.page>
