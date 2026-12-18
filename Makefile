.PHONY: push

push:
	# Удаляем всю историю локально
	rm -rf .git
	git init -b main

	# Добавляем файлы как единственный новый коммит
	git add .
	git commit -m "feat: update repository"

	# Привязываем удалённый репозиторий
	git remote add origin git@github.com:artkzmin/mc.git

	# Полностью перезаписываем удалённую историю ветки main
	git push --force --set-upstream origin main
