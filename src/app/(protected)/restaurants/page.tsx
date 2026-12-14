import { CreateRestaurantDialog } from "@/features/restaurants/components/create-restaurant-dialog";
import { RestaurantList } from "@/features/restaurants/components/restaurant-list";

/** A thin page: it only arranges feature components. The logic lives in the feature. */
export default function RestaurantsPage() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Restaurants</h1>
          <p className="text-muted-foreground">
            The restaurants you&apos;re a member of.
          </p>
        </div>
        <CreateRestaurantDialog />
      </div>

      <RestaurantList />
    </section>
  );
}
