# API integration service for Flutter
class ApiService {
  static const String baseUrl = 'http://localhost:8000/api/v1';

  // Authentication
  Future<Map<String, dynamic>> register({
    required String email,
    required String password,
    required String firstName,
    required String lastName,
  }) async {
    // TODO: Implement registration
    return {};
  }

  Future<Map<String, dynamic>> login({
    required String email,
    required String password,
  }) async {
    // TODO: Implement login
    return {};
  }

  // Products
  Future<List<dynamic>> getProducts({int skip = 0, int limit = 20}) async {
    // TODO: Fetch products from API
    return [];
  }

  Future<Map<String, dynamic>> getProduct(String productId) async {
    // TODO: Fetch single product
    return {};
  }

  // Orders
  Future<Map<String, dynamic>> createOrder(Map<String, dynamic> orderData) async {
    // TODO: Create order
    return {};
  }

  Future<List<dynamic>> getOrders() async {
    // TODO: Get user orders
    return [];
  }
}
