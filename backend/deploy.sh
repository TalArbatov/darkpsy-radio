#!/bin/bash

docker build --platform=linux/amd64 -t talarbatov/darkpsy-radio-backend .
docker push talarbatov/darkpsy-radio-backend:latest
