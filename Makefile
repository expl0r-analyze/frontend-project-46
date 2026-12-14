install: 
	npm ci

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