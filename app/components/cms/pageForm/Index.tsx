
"use client";

import { useParams } from "next/navigation";
import useFetchData from "@/app/hooks/useFetchData";

import PageInfo from "./PageInfo";
import WidgetList from "./WidgetList";
import UpdateDetails from "./UpdateDetails";

interface PageData {
  _id: string;
  title: string;
  slug: string;
  status: "draft" | "published";
  widgets: {
    _id?: string;
    type: string;
    data: Record<string, any>;
    sortOrder: number;
  }[];
}

interface PageResponse {
  success: boolean;
  data: PageData;
  message: string;
}

export default function PageForm() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const { data, loading, error } = useFetchData<PageResponse>(`/api/v1/pages/${id}`);

  const widgets = data ? data.data.widgets : [];
  return (
    <>
		<section className="flex flex-col gap-10">
			<div className="pageMeta flex gap-10">
				<PageInfo />
				<UpdateDetails />
			</div>
			<WidgetList widgets = {widgets} />
		</section>
	</>
  );
}
