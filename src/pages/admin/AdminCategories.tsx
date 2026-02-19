import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, ToggleLeft, ToggleRight, Save, X, Home, Building2, Map, Hammer, Crown, Trees } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getCategories, saveCategories, Category } from '@/data/mockData';
import { toast } from 'sonner';

const iconOptions = [
  { name: 'Home', icon: Home },
  { name: 'Building2', icon: Building2 },
  { name: 'Map', icon: Map },
  { name: 'Hammer', icon: Hammer },
  { name: 'Crown', icon: Crown },
  { name: 'Trees', icon: Trees },
];

const getIconComponent = (iconName: string) => {
  const iconOption = iconOptions.find(i => i.name === iconName);
  return iconOption ? iconOption.icon : Home;
};

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    icon: 'Home',
  });

  useEffect(() => {
    setCategories(getCategories());
  }, []);

  const handleAdd = () => {
    setIsAdding(true);
    setFormData({ name: '', slug: '', description: '', icon: 'Home' });
  };

  const handleEdit = (category: Category) => {
    setEditingId(category.id);
    setFormData({
      name: category.name,
      slug: category.slug,
      description: category.description,
      icon: category.icon,
    });
  };

  const handleSave = () => {
    if (!formData.name || !formData.slug) {
      toast.error('Name and slug are required');
      return;
    }

    if (isAdding) {
      const newCategory: Category = {
        id: Date.now().toString(),
        ...formData,
        isActive: true,
        propertyCount: 0,
      };
      const updated = [...categories, newCategory];
      setCategories(updated);
      saveCategories(updated);
      toast.success('Category created successfully');
    } else if (editingId) {
      const updated = categories.map(c =>
        c.id === editingId ? { ...c, ...formData } : c
      );
      setCategories(updated);
      saveCategories(updated);
      toast.success('Category updated successfully');
    }

    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: '', slug: '', description: '', icon: 'Home' });
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: '', slug: '', description: '', icon: 'Home' });
  };

  const handleToggle = (id: string) => {
    const updated = categories.map(c =>
      c.id === id ? { ...c, isActive: !c.isActive } : c
    );
    setCategories(updated);
    saveCategories(updated);
    toast.success('Category status updated');
  };

  const handleDelete = (id: string) => {
    const updated = categories.filter(c => c.id !== id);
    setCategories(updated);
    saveCategories(updated);
    toast.success('Category deleted');
  };

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-serif font-semibold text-foreground">Categories</h1>
            <p className="text-muted-foreground mt-1">Manage property categories and types</p>
          </div>
          <Button onClick={handleAdd} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Category
          </Button>
        </div>

        {/* Add/Edit Form */}
        {(isAdding || editingId) && (
          <Card className="border-gold/20">
            <CardHeader>
              <CardTitle className="text-lg">{isAdding ? 'Add New Category' : 'Edit Category'}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                    className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                    placeholder="Category name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Slug</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                    placeholder="category-slug"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <input
                    type="text"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                    placeholder="Category description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Icon</label>
                  <div className="flex gap-2">
                    {iconOptions.map((option) => {
                      const IconComp = option.icon;
                      return (
                        <button
                          key={option.name}
                          onClick={() => setFormData({ ...formData, icon: option.name })}
                          className={`p-2 rounded-lg border transition-colors ${
                            formData.icon === option.name
                              ? 'border-gold bg-gold/10 text-gold'
                              : 'border-border hover:border-gold/50'
                          }`}
                        >
                          <IconComp className="w-5 h-5" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" onClick={handleCancel}>
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
                <Button onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => {
            const IconComp = getIconComponent(category.icon);
            return (
              <Card key={category.id} className={!category.isActive ? 'opacity-60' : ''}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        category.isActive ? 'bg-gold/10 text-gold' : 'bg-muted text-muted-foreground'
                      }`}>
                        <IconComp className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">{category.name}</h3>
                        <p className="text-sm text-muted-foreground">/{category.slug}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggle(category.id)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {category.isActive ? (
                        <ToggleRight className="w-6 h-6 text-emerald" />
                      ) : (
                        <ToggleLeft className="w-6 h-6" />
                      )}
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">{category.description}</p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <span className="text-sm text-muted-foreground">
                      {category.propertyCount} properties
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(category)}
                        className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-muted-foreground" />
                      </button>
                      <button
                        onClick={() => handleDelete(category.id)}
                        className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
