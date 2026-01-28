### create a new repository on the command line



```
echo "# wechat_app" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main

git remote add all git@github.com:acktomas/wechat_app.git

git remote set-url --add --push all git@github.com:acktomas/wechat_app.git
git remote set-url --add --push all git@gitee.com:acktomas/wechat_app.git

git push -u all main

# 更新 all 这个默认远程仓库的地址
$ git remote set-url all git@gitee.com:acktomas/wechat_app.git
```

### push an existing repository from the command line



```
git remote add origin https://github.com/acktomas/wechat_app.git
git branch -M main
git push -u origin main
```



