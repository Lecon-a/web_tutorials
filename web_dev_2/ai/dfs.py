'''
DFS Algorithm:
    step 1: Start at the root node (or any arbitrary node as the starting point).
    step 2: Push the starting node onto the stack.
    step 3: While the stack is not empty, do the following: 
        step 3.1: Pop the top node from the stack.
        step 3.2: If the popped node is the goal node, return success.
        step 3.3: Otherwise, push all unvisited neighbors of the popped node onto the stack.
    step 4: If the stack is empty and the goal node has not been found, return failure.
    step 5: End.
    
    Time Complexity: 
    O(V + E) where V is the number of vertices and E is the number of edges in the graph.
'''

def dfs(graph, start, goal):
    stack = [start]
    visited = set()
    while stack: 
        node = stack.pop()
        if node == goal:
            return True
        if node not in visited:
            visited.add(node)
            stack.extend(neighbor for neighbor in graph[node] if neighbor not in visited)
    return False

# Example usage:
if __name__ == "__main__":

    graph = {
        'A': ['B', 'C'],
        'B': ['D', 'E'],
        'C': ['F'],
        'D': [],
        'E': [],
        'F': []
    }

    start_node = 'A'
    goal_node = input("Enter goal node (D, E, F): ").upper()
    result = dfs(graph, start_node, goal_node)
    print(f"Path from {start_node} to {goal_node} exists: {result}")
    