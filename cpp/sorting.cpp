
#include <iostream>
#include <vector>
#include <algorithm>
#include <chrono>
#include <iomanip>

using namespace std;
using namespace chrono;

// Prevent benchmark work from being optimized away.
volatile long long benchmarkSink = 0;

// Bubble Sort
void bubbleSort(vector<int>& arr) {
    int n = static_cast<int>(arr.size());

    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}

// Selection Sort
void selectionSort(vector<int>& arr) {
    int n = static_cast<int>(arr.size());

    for (int i = 0; i < n - 1; i++) {
        int minIndex = i;

        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        if (minIndex != i) {
            swap(arr[i], arr[minIndex]);
        }
    }
}

// Insertion Sort
void insertionSort(vector<int>& arr) {
    int n = static_cast<int>(arr.size());

    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;

        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}

// Merge Sort
void merge(vector<int>& arr, int left, int mid, int right) {
    vector<int> temp;

    int i = left;
    int j = mid + 1;

    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {
            temp.push_back(arr[i++]);
        } else {
            temp.push_back(arr[j++]);
        }
    }

    while (i <= mid) {
        temp.push_back(arr[i++]);
    }

    while (j <= right) {
        temp.push_back(arr[j++]);
    }

    for (int k = 0; k < static_cast<int>(temp.size()); k++) {
        arr[left + k] = temp[k];
    }
}

void mergeSort(vector<int>& arr, int left, int right) {
    if (left >= right) return;

    int mid = left + (right - left) / 2;

    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);

    merge(arr, left, mid, right);
}

// Quick Sort
int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;

    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }

    swap(arr[i + 1], arr[high]);

    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);

        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

// Run selected algorithm
void runSort(vector<int>& arr, int choice) {
    switch (choice) {
        case 1:
            bubbleSort(arr);
            break;

        case 2:
            selectionSort(arr);
            break;

        case 3:
            insertionSort(arr);
            break;

        case 4:
            mergeSort(arr, 0, static_cast<int>(arr.size()) - 1);
            break;

        case 5:
            quickSort(arr, 0, static_cast<int>(arr.size()) - 1);
            break;
    }
}

// Checksum
long long getChecksum(const vector<int>& arr) {
    long long sum = 0;

    for (int value : arr) {
        sum += value;
    }

    return sum;
}

// Measure average sorting time in one batch
double measureBatch(const vector<int>& originalArray, int choice) {
    const double targetNanoseconds = 30000000.0;
    const int maxRuns = 1000000;

    double totalNanoseconds = 0.0;
    int runs = 0;

    while (totalNanoseconds < targetNanoseconds && runs < maxRuns) {
        // Copy is outside the timed section.
        vector<int> workingArray = originalArray;

        auto startTime = steady_clock::now();

        runSort(workingArray, choice);

        auto endTime = steady_clock::now();

        duration<double, nano> elapsed = endTime - startTime;

        totalNanoseconds += elapsed.count();

        benchmarkSink = benchmarkSink + getChecksum(workingArray);

        runs++;
    }

    if (runs == 0) return 0.0;

    return totalNanoseconds / runs;
}

// Median of seven benchmark batches
double getMedianTime(const vector<int>& originalArray, int choice) {
    // Warm-up
    vector<int> warmupArray = originalArray;

    runSort(warmupArray, choice);

    benchmarkSink = benchmarkSink + getChecksum(warmupArray);

    const int batchCount = 7;

    vector<double> batchTimes;

    for (int i = 0; i < batchCount; i++) {
        double batchTime = measureBatch(originalArray, choice);
        batchTimes.push_back(batchTime);
    }

    sort(batchTimes.begin(), batchTimes.end());

    return batchTimes[batchCount / 2];
}

// Main
int main() {
    int n, choice;

    if (!(cin >> n) || n <= 0 || n > 100) {
        cerr << "Invalid array size!";
        return 1;
    }

    vector<int> originalArray(n);

    for (int i = 0; i < n; i++) {
        if (!(cin >> originalArray[i])) {
            cerr << "Invalid array input!";
            return 1;
        }
    }

    if (!(cin >> choice) || choice < 1 || choice > 5) {
        cerr << "Invalid sorting choice!";
        return 1;
    }

    // Benchmark
    double medianNanoseconds = getMedianTime(originalArray, choice);

    double sortingMilliseconds = medianNanoseconds / 1000000.0;

    // Final sorted output
    vector<int> sortedArray = originalArray;

    runSort(sortedArray, choice);

    cout << fixed << setprecision(9);

    cout << "Sorting Time: "
         << sortingMilliseconds
         << " ms" << endl;

    cout << "Sorted Array: ";

    for (int num : sortedArray) {
        cout << num << " ";
    }

    cout << endl;

    return 0;
}
