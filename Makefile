install: 
	npm ci

gendiff:
	node bin/gendiff.js

publish:
	npm publish --dry-run

link:
	npm link

lint:
	npx eslint .

fix:
	npx eslint --fix .

test:
	npx vitest run

test-coverage:
	npx vitest run --coverage

check: lint test