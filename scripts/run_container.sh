#!/bin/bash

cd /home/ubuntu/aws-node-docker-autoscale/app

docker build -t node-demo .

docker run -d -p 5000:5000 node-demo
