def greatestNumber(array):
    for i in array:
    # Assume for now that i is the greatest:
        isIValTheGreatest = True
        for j in array:
        # If we find another value that is greater than i,
        # i is not the greatest:
            if j > i:
                isIValTheGreatest = False
        # If, by the time we checked all the other numbers, i
        # is still the greatest, it means that i is the greatest number:
        if isIValTheGreatest:
            return i
        
def optimizeGreatestNumber(arr):
    max = arr[0]
    for i in arr:
        if max < i:
            max = i
    return max
        
print("O(N^2): ", greatestNumber([2,1,5,3,8,9,7,6]))
print("O(N): ", optimizeGreatestNumber([2,1,5,3,8,9,7,6]))

arr = [2,1,5,3,8,9,7,6]

arr[0], arr[3] = arr[3], arr[0]

print("Swap: ", arr)