'''
BFS Algorithm:
    step 1: Start at the root node (or any arbitrary node as the starting point).
    step 2: Enqueue the starting node onto the queue.
    step 3: While the queue is not empty, do the following: 
        step 3.1: Dequeue the front node from the queue.
        step 3.2: If the dequeued node is the goal node, return success.
        step 3.3: Otherwise, enqueue all unvisited neighbors of the dequeued node onto the queue.
    step 4: If the queue is empty and the goal node has not been found, return failure.
    step 5: End.

    Time Complexity:
    O(V + E) where V is the number of vertices and E is the number of edges in the graph.
'''