SERVICE_NAME := node-ui
SERVICE_IMAGE := openhorizon/$(SERVICE_NAME)
SERVICE_VERSION := 1.0.0
HORIZON_PORT := 3000

.PHONY: init build dev run stop test push publish clean distclean

init:
	@echo "No code generation required for $(SERVICE_NAME)"

build:
	docker build -t $(SERVICE_IMAGE):$(SERVICE_VERSION) .

dev:
	docker run -it --rm -p $(HORIZON_PORT):$(HORIZON_PORT) \
		-v "$$(pwd)/src:/app/src" \
		-v "$$(pwd)/package.json:/app/package.json" \
		-v "$$(pwd)/package-lock.json:/app/package-lock.json" \
		$(SERVICE_IMAGE):$(SERVICE_VERSION) sh

run:
	docker run -d --name $(SERVICE_NAME) -p $(HORIZON_PORT):$(HORIZON_PORT) \
		$(SERVICE_IMAGE):$(SERVICE_VERSION)

stop:
	docker stop $(SERVICE_NAME) 2>/dev/null || true
	docker rm $(SERVICE_NAME) 2>/dev/null || true

test:
	@echo "Running tests for $(SERVICE_NAME)"
	docker run --rm $(SERVICE_IMAGE):$(SERVICE_VERSION) npm test

push:
	docker push $(SERVICE_IMAGE):$(SERVICE_VERSION)

publish:
	@echo "Publishing $(SERVICE_NAME) to Horizon Management Hub"
	@echo "Use: hzn exchange service publish -f service.json"

clean: stop
	docker rmi $(SERVICE_IMAGE):$(SERVICE_VERSION) 2>/dev/null || true

distclean: clean
	docker system prune -f
	docker network prune -f
