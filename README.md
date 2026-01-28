### create a new repository on the command line



```
echo "# wechat_app" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/acktomas/wechat_app.git
git push -u origin main
```

### push an existing repository from the command line



```
git remote add origin https://github.com/acktomas/wechat_app.git
git branch -M main
git push -u origin main
```



#### 简易的命令行入门教程:

Git 全局设置:

```
git config --global user.name "acktomas"
git config --global user.email "acktomas@126.com"
```

创建 git 仓库:

```
mkdir wechat_app
cd wechat_app
git init 
touch README.md
git add README.md
git commit -m "first commit"
git remote add origin https://gitee.com/acktomas/wechat_app.git
git push -u origin "master"
```

已有仓库?

```
cd existing_git_repo
git remote add origin https://gitee.com/acktomas/wechat_app.git
git push -u origin "master"
```