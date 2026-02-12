import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Grid3x3,
  List,
  Edit,
  Trash2,
  Eye,
} from "lucide-react";
import { Card, CardContent } from "../../components/admin/ui/Card";
import { Button } from "../../components/admin/ui/Button";
import { Badge } from "../../components/admin/ui/Badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Pagination,
} from "../../components/admin/ui/Table";
import { Modal } from "../../components/admin/ui/Modal";

type ViewMode = "grid" | "list";

export default function Products() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const products = [
    {
      id: 1,
      name: "تی‌شرت مشکی",
      category: "لباس",
      price: "۱۲۵,۰۰۰",
      stock: 45,
      status: "موجود",
      image: "🎽",
    },
    {
      id: 2,
      name: "شلوار جین",
      category: "لباس",
      price: "۲۳۵,۰۰۰",
      stock: 23,
      status: "موجود",
      image: "👖",
    },
    {
      id: 3,
      name: "کفش ورزشی",
      category: "کفش",
      price: "۴۵۰,۰۰۰",
      stock: 12,
      status: "موجود",
      image: "👟",
    },
    {
      id: 4,
      name: "کیف دستی",
      category: "اکسسوری",
      price: "۱۸۵,۰۰۰",
      stock: 8,
      status: "کم",
      image: "👜",
    },
    {
      id: 5,
      name: "عینک آفتابی",
      category: "اکسسوری",
      price: "۹۵,۰۰۰",
      stock: 0,
      status: "ناموجود",
      image: "🕶️",
    },
    {
      id: 6,
      name: "ساعت مچی",
      category: "اکسسوری",
      price: "۳۲۵,۰۰۰",
      stock: 34,
      status: "موجود",
      image: "⌚",
    },
    {
      id: 7,
      name: "کوله پشتی",
      category: "کیف",
      price: "۱۵۵,۰۰۰",
      stock: 19,
      status: "موجود",
      image: "🎒",
    },
    {
      id: 8,
      name: "کلاه",
      category: "اکسسوری",
      price: "۶۵,۰۰۰",
      stock: 56,
      status: "موجود",
      image: "🧢",
    },
  ];

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
              محصولات
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-400 font-medium">
              مدیریت محصولات فروشگاه
            </p>
          </div>
          <Button
            variant="primary"
            icon={<Plus className="w-4 h-4" />}
            onClick={() => setIsAddModalOpen(true)}
          >
            افزودن محصول
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="جستجوی محصول..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-slate-400"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" icon={<Filter className="w-4 h-4" />}>
              فیلترها
            </Button>
            <div className="flex gap-1 bg-slate-200 dark:bg-slate-700 p-1 rounded-lg">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded ${viewMode === "grid" ? "bg-white dark:bg-slate-600 shadow" : "hover:bg-slate-100 dark:hover:bg-slate-600"}`}
              >
                <Grid3x3 className="w-4 h-4 text-slate-700 dark:text-slate-300" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded ${viewMode === "list" ? "bg-white dark:bg-slate-600 shadow" : "hover:bg-slate-100 dark:hover:bg-slate-600"}`}
              >
                <List className="w-4 h-4 text-slate-700 dark:text-slate-300" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {viewMode === "grid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} hover className="group">
              <CardContent className="p-4">
                <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-lg mb-4 flex items-center justify-center text-6xl">
                  {product.image}
                </div>
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-slate-900 dark:text-white">
                      {product.name}
                    </h3>
                    <Badge
                      variant={
                        product.status === "موجود"
                          ? "success"
                          : product.status === "کم"
                            ? "warning"
                            : "danger"
                      }
                      size="sm"
                    >
                      {product.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                    {product.category}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-slate-600 dark:text-slate-300">
                      {product.price} تومان
                    </span>
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      موجودی: {product.stock}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {viewMode === "list" && (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>محصول</TableHead>
                  <TableHead>دسته‌بندی</TableHead>
                  <TableHead>قیمت</TableHead>
                  <TableHead>موجودی</TableHead>
                  <TableHead>وضعیت</TableHead>
                  <TableHead>عملیات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                          {product.image}
                        </div>
                        <span className="font-semibold">{product.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>
                      <span className="font-bold text-slate-600 dark:text-slate-300">
                        {product.price} تومان
                      </span>
                    </TableCell>
                    <TableCell>{product.stock}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          product.status === "موجود"
                            ? "success"
                            : product.status === "کم"
                              ? "warning"
                              : "danger"
                        }
                        size="sm"
                      >
                        {product.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="p-4">
              <Pagination
                currentPage={currentPage}
                totalPages={5}
                onPageChange={setCurrentPage}
              />
            </div>
          </CardContent>
        </Card>
      )}

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="افزودن محصول جدید"
        size="lg"
        footer={
          <div className="flex gap-3 justify-end">
            <Button
              variant="secondary"
              onClick={() => setIsAddModalOpen(false)}
            >
              انصراف
            </Button>
            <Button variant="primary">ذخیره محصول</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              نام محصول
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500"
              placeholder="نام محصول را وارد کنید"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                دسته‌بندی
              </label>
              <select className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500">
                <option>لباس</option>
                <option>کفش</option>
                <option>اکسسوری</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                قیمت (تومان)
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500"
                placeholder="۰"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              موجودی
            </label>
            <input
              type="number"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500"
              placeholder="۰"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              توضیحات
            </label>
            <textarea
              rows={4}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500"
              placeholder="توضیحات محصول..."
            />
          </div>
        </div>
      </Modal>
    </>
  );
}
